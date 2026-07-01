import { supabase } from "@ai-media/db";

async function main() {
  const { data, error } = await supabase
    .from("topics")
    .select("*")
    .limit(5);

  if (error) {
    console.error(error);
    return;
  }

  console.log(data);
}

main();