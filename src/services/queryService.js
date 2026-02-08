const supabase = require("../config/supabase");

const saveQuery = async (userId, queryText) => {
  const { error } = await supabase.from("queries").insert([
    {
      user_id: userId,
      query_text: queryText
    }
  ]);

  if (error) {
    throw error;
  }
};

module.exports = { saveQuery };
