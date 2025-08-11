import React, { useReducer, createContext,useEffect } from 'react'
import { auth } from '../config/firebase'
import { onAuthStateChanged } from 'firebase/auth'

export const AuthContext = createContext()

const initialState = { isAuthenticated: false, user:null }

const reducer = (state, action) => {
    switch (action.type) {
        case "LOGIN":
            return { isAuthenticated: true, user: action.payload ? action.payload.user : null };
        case "LOGOUT":
            return { isAuthenticated: false, user: null };
        default:
            return state;
    }
};

export default function AuthContextProvider(props) {

    const [state, dispatch] = useReducer(reducer, initialState)

    useEffect(()=>{
        onAuthStateChanged(auth, (user) => {
            if (user) {
              // User is signed in, see docs for a list of available properties
              // https://firebase.google.com/docs/reference/js/auth.user
                // console.log(user)
                // console.log("User is Signed in")
                dispatch({type: "LOGIN",payload: {user} })
            } else {

            //  console.log("User is Signed out")
             dispatch({ type: "LOGOUT" , user: null})
            }
          });
    },[])
    return (
        <AuthContext.Provider value={{ ...state, dispatch }}>
            {props.children}
        </AuthContext.Provider>
    )
}
