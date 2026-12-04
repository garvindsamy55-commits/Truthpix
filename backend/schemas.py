from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class Dimensions(BaseModel):
    width: int
    height: int

class MetadataRecord(BaseModel):
    filename: str
    filesize: int
    mime_type: str
    sha256: str
    dimensions: Dimensions
    has_exif: bool = False
    camera_make: Optional[str] = None
    camera_model: Optional[str] = None
    lens_model: Optional[str] = None
    software: Optional[str] = None
    c2pa_present: bool = False
    c2pa_issuer: Optional[str] = None

class SuspiciousRegion(BaseModel):
    id: str
    x: float
    y: float
    width: float
    height: float
    label: str
    confidence: float
    anomaly_type: str
    description: str

class EngineEvidence(BaseModel):
    id: str
    name: str
    code: str
    status: str
    verdict: str
    confidence: float
    summary: str
    details: List[str]
    metrics: Dict[str, Any]

class AnalysisResponse(BaseModel):
    id: str
    status: str
    timestamp: str
    filename: str
    overall_assessment: str = Field(..., description="LIKELY_AUTHENTIC | LIKELY_AI_GENERATED | POSSIBLY_MANIPULATED | INCONCLUSIVE")
    calibrated_confidence: float
    confidence_interval: List[float]
    metadata: MetadataRecord
    engines: Dict[str, EngineEvidence]
    regions: List[SuspiciousRegion]
    processing_duration_ms: float
