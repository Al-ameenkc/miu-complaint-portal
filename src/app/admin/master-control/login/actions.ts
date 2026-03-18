"use server";

export async function verifyMasterKey(inputKey: string) {
  const MASTER_KEY = process.env.MASTER_CONTROL_KEY;
  
  if (inputKey === MASTER_KEY) {
    return { success: true };
  }
  return { success: false };
}