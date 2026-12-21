const myMiddleware = (req, resizeBy, next) =>
{
    if(req.body.name)
    {
        console.log("Name Received:", req.body.name);
        next();
    }
    else
    {
        res.send("Name not matched");
    }

};
export default myMiddleware;





// import jwt from "jsonwebtoken";

// const authMiddleware = (req, res, next) => {
//     try {
//         const token = req.headers.authorization;

//         if (!token) {
//             return res.status(401).json({
//                 message: "Token not provided"
//             });
//         }

//         const decoded = jwt.verify(
//             token.split(" ")[1],
//             process.env.JWT_SECRET
//         );

//         req.user = decoded;

//         next();
//     }
//     catch (error) {
//         return res.status(401).json({
//             message: "Invalid token"
//         });
//     }
// };

// export default authMiddleware;