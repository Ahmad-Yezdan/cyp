# 1. Library imports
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

# 3. Index route, opens automatically on http:127.0.0.1:8000
@app.get('/')
def index():
    return {'message':'Hello, stranger'}

# 4. Expose the prediction functionality, make a prediction from the passed
#    JSON data and return the predicted Bank Note with the confidence


@app.get('/pred')
def predict(year:float,avg_rainfall:float,pesticide_tonnes:float,avg_temp:float,area:object,item:object):
    data = np.array([[year,avg_rainfall,pesticide_tonnes,avg_temp,area,item]])
    data_transformed = pre_processor.transform(data)
    prediction = model.predict(data_transformed)
    return {
        'prediction':prediction
    }

# 5. Run the API with uvicorn
if __name__ == '__main__':
    uvicorn.run(app,host='127.0.0.1',port=8000)
#uvicorn app:app --reload