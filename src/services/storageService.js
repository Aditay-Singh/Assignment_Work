const supabase = require("../config/supabase");

const getPublicUrl = (bucket, path) => {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
};

module.exports = { getPublicUrl };
