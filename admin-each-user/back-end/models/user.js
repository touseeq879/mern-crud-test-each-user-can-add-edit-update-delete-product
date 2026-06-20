import mongoose from "mongoose";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import crypto, { createHash } from "crypto"
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter your name"],
        maxLength: [50, "Your name cannot exceed 50 charactor"]
    },
    email: {
        type: String,
        required: [true, "Please enter your email"],
        unique: true
    },
    password: {
        type: String,
        required: [true, "Please enter your password"],
        maxLength: [6, "Your password must be longer 6 charactors"],
        select: false
    },
    avatar: {
        public_id: String,
        url: String
    },
    role: {
        type: String,
        default: "user"
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
}, { timestamps: true })
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        next()
    }
    this.password = await bcrypt.hash(this.password, 10)
})
userSchema.methods.getJwtToken = function () {
    return jwt.sign({ id: this._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRS_TIME })
}
userSchema.methods.comparePassword = async function (enterPassword) {
    return await bcrypt.compare(String(enterPassword), this.password)
}

// Generate Password reset token
userSchema.method.getResetPassordToken = function () {
    // Hash and restPasswordToken Field
    const resetToken = crypto.randomBytes(20).toString("hex")
    this.resetPasswordToken = createHash("sha256").update(resetToken).digest("hex")
    // Set token expire time
    this.resetPasswordExpire = Date.now() + 30 + 60 + 1000;
    return resetToken;
}
export default mongoose.model("User", userSchema);