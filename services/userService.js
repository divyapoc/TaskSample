
import User from '../models/userModel.js';


export const getUserById = async (id) => {
  const user = await User.findById(id).select('-password');
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};


export const updateUser = async (id, updates) => {
  const options = { new: true, runValidators: true };
  const updatedUser = await User.findByIdAndUpdate(id, updates, options).select('-password');
  if (!updatedUser) {
    throw new Error('User not found');
  }
  return updatedUser;
};

export const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    throw new Error('User not found');
  }
  return;
};
