import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  picture: string;
}

const UserSchema: Schema = new Schema({
  name: String,
  email: String,
  picture: String,
});

export default mongoose.model<IUser>("User", UserSchema);