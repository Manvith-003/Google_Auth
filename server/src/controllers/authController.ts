import { Request, Response } from "express";
import { OAuth2Client } from "google-auth-library";
import User from "../model/user";
import console from "console";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleAuth = async (req: Request, res: Response) => {
  try {
    const { token } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    console.log(payload);

    let user = await User.findOne({ email: payload?.email });

    if (!user) {
      user = await User.create({
        name: payload?.name,
        email: payload?.email,
        picture: payload?.picture,
      });
    }

    res.json(user);
  } catch (error) {
    console.error("Authentication Error Details:", error);
    res.status(401).json({ error: "Authentication failed", details: error instanceof Error ? error.message : "Unknown error" });
  }
};