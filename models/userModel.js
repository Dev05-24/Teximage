import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    creditBalance: {type: Number, default: 5}
})

// first it will search for exisiting model where the name is user if the user exist then it will use that model else it will create a new model using this schema
const userModel = mongoose.model.user || mongoose.model("user", userSchema);

export default userModel;