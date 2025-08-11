import uvicorn
from fastapi import FastAPI
import numpy as np
import pickle
import pandas as pd

# 2. Create the app object
app = FastAPI()
mdl = open("dtr.pkl","rb")
model = pickle.load(mdl)
prc = open("preprocessor.pkl","rb")
pre_processor = pickle.load(prc)

year = 2020
avg_rainfall = 20
pesticide_tonnes = 2017.11
avg_temp = 26.55
area = 'Pakistan'
item = 'Rice, paddy'

# data = np.array([[year,avg_rainfall,pesticide_tonnes,avg_temp,area,item]])
# data_transformed = pre_processor.transform(data)
# prediction = model.predict(data_transformed)
# print(prediction)
def predict(year:float,avg_rainfall:float,pesticide_tonnes:float,avg_temp:float,area:object,item:object):
    data = np.array([[year,avg_rainfall,pesticide_tonnes,avg_temp,area,item]])
    data_transformed = pre_processor.transform(data)
    prediction = model.predict(data_transformed)
    return {
        'prediction':prediction
    }

prediction = predict(year=year,avg_rainfall= avg_rainfall,pesticide_tonnes = pesticide_tonnes,avg_temp = avg_temp,area=area,item=item)
print(prediction['prediction'])