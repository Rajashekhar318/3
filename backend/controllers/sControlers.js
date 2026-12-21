import Student from "../Student.js";
import bcrypt from "bcryptjs";

export const registerStudent = async(req, res) =>
{
    try
    {
        const{name, email, password, course, roll} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            course,
            roll
        });

        res.status(201).json({
            message:"Student created successfully",
            student
        });
    }
    catch(error)
    {
    res.status(500).json({
        message:error.message

    });
}
};


export const loginStudent = async(req, res) =>
{
    try
    {
        const {email, password} = req.body;
        const student = await Student.findOne(req.body);


        if(!student)
        {
            res.status(404).json({message:"student Not Found"});
        }

        const isMatch = await bcrypt.compare(password, student.password);

        if (!isMatch) {
            return res.status(401).json({
            message: "Invalid password"
        });
}
    }
    catch(error)
    {
        res.status(500).json({message:"message:error.message"});
    }
};

export const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};



export const getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};




export const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(student);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};




export const patchStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );

        res.status(200).json(student);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};




export const deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Student deleted successfully"
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
