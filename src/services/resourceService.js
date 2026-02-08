const supabase = require("../config/supabase");

const getResources = async () => {
  const { data, error } = await supabase
    .from("resources")
    .select("*");

  if (error) {
    throw error;
  }

  return data;
};

module.exports = {
  getResources
};
