import { createSlice } from '@reduxjs/toolkit';


export const myfunction = createSlice({
    name: "myfunction",
    initialState: {
        data: [],
        search: null
    },
    reducers: {
        add: (state, action) => {
            state.data.push(
                {
                    id: Date.now(),
                    name: action.payload.name,
                    age: action.payload.age || "not found",
                    course: action.payload.course || "not found",
                    state: action.payload.state || "notgraduition",
                    tel: action.payload.tel || "not found",
                    mail: action.payload.mail || "not found",
                    img: action.payload.img ||"https://cdn-icons-png.flaticon.com/512/149/149071.png"
                })
        },
        list_student: () => {
        },
        details: () => {
        },
        update: (state, action) => {
            const student = state.data.find((s) => s.id === action.payload.id)
            if (student) {
                student.name = action.payload.name
                student.age = action.payload.age
                student.state = action.payload.state
                student.course = action.payload.course
                student.tel = action.payload.tel
                student.mail = action.payload.mail
            }
        },
        search: (state, action) => {
            const term = action.payload?.trim().toLowerCase() || ""

            if (!term) {
                state.search = null
                return
            }

            state.search = state.data.filter(elem =>
                (elem.name || "").toLowerCase().includes(term)
            )
        }
    }
})

export default myfunction.reducer
export const { add, list_student, details, update, search } = myfunction.actions