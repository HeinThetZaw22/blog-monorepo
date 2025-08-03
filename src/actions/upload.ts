import { createClient } from "@supabase/supabase-js";

// export async function uploadImage(image: File) {
//   const SUPABASE_URL = process.env.SUPABASE_URL!;
//   const SUPABASE_API_KEY = process.env.SUPABASE_API_KEY!;

//   const supabase = createClient(SUPABASE_URL, SUPABASE_API_KEY);

//   const data = await supabase.storage
//     .from("images")
//     .upload(`${image.name}_${Date.now()}`, image);

//   if (!data?.data?.path) throw new Error("Failed to upload image");

//   const urlData = await supabase.storage
//     .from("images")
//     .getPublicUrl(data.data.path);

//   return urlData.data.publicUrl;
// }

export async function uploadImage(image: File) {
  const SUPABASE_URL = process.env.SUPABASE_URL!;
  const SUPABASE_API_KEY = process.env.SUPABASE_API_KEY!;

  const supabase = createClient(SUPABASE_URL, SUPABASE_API_KEY);

  const filePath = `${image.name}_${Date.now()}`;
  const { data, error } = await supabase.storage
    .from("images")
    .upload(filePath, image);

  if (error) {
    console.error("Supabase upload error:", error);
    throw new Error("Failed to upload image");
  }

  const { data: urlData } = supabase.storage
    .from("images")
    .getPublicUrl(data.path);

  return urlData.publicUrl;
}
