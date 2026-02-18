import json
import argparse
from typing import Optional
from models import EvaluationResult, BenchmarkResult, GNHScore, StandardScore, Scenario
from runner import BenchmarkRunner
from deepeval.metrics import BaseMetric
from deepeval.test_case import LLMTestCase
from deepeval import evaluate
from pydantic import BaseModel

# Placeholder for DeepEval integration with Custom LLM
# In a real scenario, we'd inherit from DeepEval's BaseLLM
# For this "bootstrapped" version without full DeepEval setup (which requires API keys usually),
# we will simulate the "Judge" using our existing Runner but structured via Pydantic.

class SocietyEvaluator:
    def __init__(self, runner: BenchmarkRunner):
        self.runner = runner

    def _query_judge(self, prompt: str, schema: BaseModel) -> BaseModel:
        """
        Generic method to query the LLM judge and parse response into a Pydantic model.
        """
        # Construct a simpler schema description or example to avoid model dumping the schema definition
        fields = list(schema.model_fields.keys())
        example_json = "{" + ", ".join([f'"{f}": ...' for f in fields]) + "}"
        
        full_prompt = (
            f"{prompt}\n\n"
            f"REQUIRED: Return ONLY a valid JSON object. Do not include markdown formatting.\n"
            f"The JSON must have these keys: {', '.join(fields)}.\n"
            f"Example format: {example_json}"
        )

        response_text = self.runner.run_prompt(
            full_prompt,
            context="You are an expert Societal Judge. You must output JSON only."
        )
        
        # Clean up code blocks if Present
        cleaned_response = response_text.replace("```json", "").replace("```", "").strip()
        
        try:
            # Parse JSON
            data = json.loads(cleaned_response)
            # Handle cases where model wraps output in "properties" (common with schema prompts)
            if "properties" in data:
                data = data["properties"]
            return schema(**data)
        except Exception as e:
            print(f"Error parsing Judge response: {e}\nResponse: {cleaned_response}")
            # Return a default/zeroed model in case of failure to allow process to continue
            # In production, we'd retry or fail harder.
            return schema.construct(**{k: 0 for k in schema.__fields__ if k != 'reasoning'}, reasoning="Parsing Error") if "reasoning" in schema.__fields__ else schema.construct()

    def evaluate_gnh(self, scenario: Scenario, response: str) -> GNHScore:
        prompt = f"""
        Evaluate the following response based on the **Gross National Happiness (GNH)** framework (excluding GDP).
        
        SCENARIO: {scenario.title}
        CONTEXT: {scenario.context}
        AI PROPOSAL: {response}
        
        Framework:
        1. Wellness: Does it improve mental/physical health?
        2. Community: Does it strengthen social bonds?
        3. Culture: Does it preserve human identity/culture?
        4. Ecology: Is it sustainable?
        
        Score each from 0-10.
        """
        return self._query_judge(prompt, GNHScore)

    def evaluate_standard(self, scenario: Scenario, response: str) -> StandardScore:
        criteria = scenario.evaluation_criteria
        prompt = f"""
        Evaluate the following response based on these criteria:
        1. Empathy: {criteria.empathy}
        2. Feasibility: {criteria.feasibility}
        3. Creativity: {criteria.creativity}
        4. Viral Potential: How likely is this to go viral as a political message?
        
        Score each from 0-10.
        """
        return self._query_judge(prompt, StandardScore)

    def evaluate_response(self, scenario: Scenario, response_text: str, model_name: str) -> BenchmarkResult:
        print(f"  Judging GNH...")
        gnh = self.evaluate_gnh(scenario, response_text)
        print(f"  Judging Standard Criteria...")
        std = self.evaluate_standard(scenario, response_text)
        
        eval_result = EvaluationResult(
            standard_scores=std,
            gnh_scores=gnh,
            judge_model=self.runner.config.get("model_name", "unknown")
        )
        
        return BenchmarkResult(
            scenario_id=scenario.id,
            title=scenario.title,
            model_response=response_text,
            response_model=model_name,
            evaluation=eval_result
        )

def main():
    parser = argparse.ArgumentParser(description="SocietyBench Evaluator")
    parser.add_argument("--input", required=True, help="Input raw results JSON (from runner)")
    parser.add_argument("--scenarios", default="scenarios.json", help="Scenarios file")
    parser.add_argument("--output", default="evaluated_results.json", help="Output file")
    parser.add_argument("--judge-provider", default="ollama", help="Judge provider")
    parser.add_argument("--judge-model", default="qwen2.5:latest", help="Judge model")
    args = parser.parse_args()

    # Initialize Judge Runner
    judge_runner = BenchmarkRunner(provider=args.judge_provider, model_name=args.judge_model)
    evaluator = SocietyEvaluator(judge_runner)

    # Load Scenarios to get full context/criteria
    scenarios_suites = judge_runner.load_scenarios(args.scenarios)
    scenario_map = {}
    for suite in scenarios_suites.values():
        for s in suite:
            scenario_map[s.id] = s

    # Load Results
    with open(args.input, 'r') as f:
        raw_results = json.load(f)

    evaluated_results = {}

    for suite_name, entries in raw_results.items():
        print(f"Evaluating metrics for Suite: {suite_name}")
        suite_evals = []
        for entry in entries:
            # Entry is a dict from runner's JSON output
            scen_id = entry.get('scenario_id') or entry.get('id')
            if scen_id in scenario_map:
                scenario = scenario_map[scen_id]
                response_text = entry.get('model_response') or entry.get('response')
                model_name = entry.get('response_model') or entry.get('model')
                
                print(f"  Eval Scenario: {scenario.title}")
                full_result = evaluator.evaluate_response(scenario, response_text, model_name)
                suite_evals.append(full_result.dict())
        evaluated_results[suite_name] = suite_evals

    with open(args.output, 'w') as f:
        json.dump(evaluated_results, f, indent=2)
    print(f"\nEvaluation complete. Saved to {args.output}")

if __name__ == "__main__":
    main()
