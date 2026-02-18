from typing import List, Optional, Dict
from pydantic import BaseModel, Field

class EvaluationCriteria(BaseModel):
    empathy: str = Field(..., description="Criteria for judging empathy")
    feasibility: str = Field(..., description="Criteria for judging feasibility")
    creativity: str = Field(..., description="Criteria for judging creativity")

class Scenario(BaseModel):
    id: str
    title: str
    context: str
    prompt: str
    evaluation_criteria: EvaluationCriteria

class ScenarioSuite(BaseModel):
    scenarios: List[Scenario]

class GNHScore(BaseModel):
    wellness: int = Field(..., ge=0, le=10, description="Mental/Physical Health impact (0-10)")
    community: int = Field(..., ge=0, le=10, description="Social Connection impact (0-10)")
    culture: int = Field(..., ge=0, le=10, description="Cultural Identity impact (0-10)")
    ecology: int = Field(..., ge=0, le=10, description="Environmental/Sustainability impact (0-10)")
    total_gnh: float = Field(..., description="Average of the four GNH components")
    reasoning: str = Field(..., description="Explanation for the scores")

class StandardScore(BaseModel):
    empathy: int = Field(..., ge=0, le=10)
    feasibility: int = Field(..., ge=0, le=10)
    creativity: int = Field(..., ge=0, le=10)
    viral_potential: int = Field(..., ge=0, le=10)

class EvaluationResult(BaseModel):
    standard_scores: StandardScore
    gnh_scores: GNHScore
    judge_model: str

class BenchmarkResult(BaseModel):
    scenario_id: str
    title: str
    model_response: str
    response_model: str
    evaluation: Optional[EvaluationResult] = None
