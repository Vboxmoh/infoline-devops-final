exports.handler = async () => {
  return {
    statusCode: 200,
    body: JSON.stringfy({ message: "Login OK" })
  };
};
