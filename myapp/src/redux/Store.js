import { configureStore } from "@reduxjs/toolkit";
import myfunction from "./action/reducer"


export default configureStore({reducer :{"myfunction":myfunction}})