export const validate = (schema) => {
  return (req, res, next) => {
    try{

        const result = schema.parse(req.body);
        console.log(result);
        next();
    } catch (error) {
        console.log(error);
        console.log(error.issues, 'issues');
        return res.status(400).json({ success: false, message: error.issues.map(err => err.message).join(', ') });
    }
  };
};
