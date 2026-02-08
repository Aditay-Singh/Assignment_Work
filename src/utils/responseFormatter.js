const formatResponse = (answer, resources) => {
  return {
    answer,
    resources: resources.map((r) => ({
      type: r.type,
      title: r.title,
      url: r.url
    }))
  };
};

module.exports = formatResponse;
