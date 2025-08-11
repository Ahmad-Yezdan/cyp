# 1. Library imports
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware #this is alowing us to get request from one localhost to anothet localhost
import numpy as np
import pickle
from CropData import  CropData


# 2. Create the app object
app = FastAPI()

origins = [
    "http://localhost:3000",
    # Add other origins if needed
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Importing Pickle files
model = pickle.load(open("model.pkl","rb"))
area_encoder = pickle.load(open("area_encoder.pkl","rb"))
item_encoder = pickle.load(open("item_encoder.pkl","rb"))

# 4. Index route, opens automatically on http:127.0.0.1:5555
@app.get('/')
def index():
    return {'message':'Hello, stranger'}

# 5. Expose the prediction functionality, make a prediction from the passed
#    JSON data and return the predicted crop yield with the confidence

@app.post('/predict')
def predict_yield(data:CropData):
    data = data.dict()
    input_data = (data['year'],
                  data['avg_rainfall'],
                  data['pesticide_tonnes'],
                  data['avg_temp'],
                  area_encoder.transform([data['area']])[0],
                  item_encoder.transform([data['item']])[0]
                  )
    input_data_as_numpy_array = np.asarray(input_data)
    # reshape the array as we are predicting for one instance
    input_data_reshaped = input_data_as_numpy_array.reshape(1, -1)
    prediction = model.predict(input_data_reshaped)
    return prediction[0]




# 6. Run the API with uvicorn
if __name__ == '__main__':
    uvicorn.run(app,host='127.0.0.1',port=5555)
#uvicorn app:app --reload