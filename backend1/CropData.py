from pydantic import BaseModel
# Class which describes Crop measurements
class CropData(BaseModel):
    year:float
    avg_rainfall:float
    pesticide_tonnes:float
    avg_temp:float
    area:str
    item:str