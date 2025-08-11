from pydantic import BaseModel
# Class which describes Bank Notes measurements
class CropData(BaseModel):
    year:float
    avg_rainfall:float
    pesticide_tonnes:float
    avg_temp:float
    area:object
    item:object