import { date, object, string } from "yup";

export const userSchema = object({
    title: string().min(3, "At least three characters").required("Title is required"),
    description: string().min(50, "At least 50 characters").required("Description is required"),
    deadline: date().required("Date is required"),
    priority: string().required("Select one to continue")
})