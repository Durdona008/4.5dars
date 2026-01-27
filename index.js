const http = require("http")
const uui = require("uuid");
const { read_file } = require("./api/file-system");


const options = { "Content-Type": "application/json", "Access-Control-Allow-Orgin": "*" }
const app = http.createServer((req, res) => {
    const reqId = req.url.split("/")[req.url.split("/").length -1]
    console.log(reqId);
 // GET HOSPITAL

    if (req.url === "/get_hospital" && req.method === "GET") {
        const drinks = read_file("hospital.json")

        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(drinks))
    }

        // GET ONE
    if (req.url === `/get_one_hospital/${reqId}` && req.method === "GET") {
        const fileData = read_file("hospital.json")

        const foundedProduct = fileData.find((item) => item.id === reqId)

        if (!foundedProduct) {
            res.writeHead(404, options)
            return res.end(JSON.stringify({
                message: "{atient not found"
            }))
        }

        res.writeHead(200, options);
        res.end(JSON.stringify(foundedProduct))
    }

    // POST
    if (req.url === "/add_hospital" && req.method === "POST") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            const drinks = JSON.parse(body)
            const fileData = read_file("hospital.json")

            fileData.push({
                id: uuid.v4(),
                ...drinks
            })

            write_file("hospital.json", fileData)

            res.writeHead(201, { "content-type": "application/json" });
            res.end(JSON.stringify({ message: "Created patient" }));
        })
    }

    // Update
    if (req.url === "/update_hospital/" + reqId && req.method === "PUT") {
        req.on("data", chunk => {
            const data = JSON.parse(chunk)
            const { name, price, category } = data
            const fileData = read_file("hospital.json")

            const foundedProduct = fileData.find((item) => item.id === reqId)

            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "Patient not found"
                }))
            }

            fileData.forEach((item) => {
                if (item.id === reqId) {
                    item.name = name ? name : item.name
                    item.price = price ? price : item.price
                    item.category = category ? category : item.category
                }
            })

            res.writeHead(200, options);
            write_file("hospital.json", fileData)
            res.end(JSON.stringify({ message: "Updated new patient" }));
        })
    }

    // DELETE
    if (req.url === "/delete_hospital/" + reqId && req.method === "DELETE") {
        const fileData = read_file("hospital.json")

        const foundedProduct = fileData.find((item) => item.id === reqId)

        if (!foundedProduct) {
            res.writeHead(404, options)
            return res.end(JSON.stringify({
                message: "Patient not found"
            }))
        }

        fileData.forEach((item, idx) => {
                if (item.id === reqId) {
                    fileData.splice(idx, 1)
                }
            })

            res.writeHead(200, options);
            write_file("hospital.json", fileData)
            res.end(JSON.stringify({ message: "Deleted" }));
    }


     // GET STUDENTS
    if (req.url === "/get_students" && req.method === "GET") {
        const student = read_file("students.json")

        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(student))
    }

        // GET ONE
    if (req.url === `/get_one_student/${reqId}` && req.method === "GET") {
        const fileData = read_file("students.json")

        const foundedProduct = fileData.find((item) => item.id === reqId)

        if (!foundedProduct) {
            res.writeHead(404, options)
            return res.end(JSON.stringify({
                message: "{student not found"
            }))
        }

        res.writeHead(200, options);
        res.end(JSON.stringify(foundedProduct))
    }

    // POST
    if (req.url === "/add_student" && req.method === "POST") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            const student = JSON.parse(body)
            const fileData = read_file("students.json")

            fileData.push({
                id: uuid.v4(),
                ...student
            })

            write_file("students.json", fileData)

            res.writeHead(201, { "content-type": "application/json" });
            res.end(JSON.stringify({ message: "Created student" }));
        })
    }

    // Update
    if (req.url === "/update_student/" + reqId && req.method === "PUT") {
        req.on("data", chunk => {
            const data = JSON.parse(chunk)
            const { name, faculty, } = data
            const fileData = read_file("students.json")

            const foundedProduct = fileData.find((item) => item.id === reqId)

            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "Student not found"
                }))
            }

            fileData.forEach((item) => {
                if (item.id === reqId) {
                    item.name = name ? name : item.name
                    item.faculty = faculty ? faculty : item.faculty
                }
            })

            res.writeHead(200, options);
            write_file("students.json", fileData)
            res.end(JSON.stringify({ message: "Updated new student" }));
        })
    }

    // DELETE
    if (req.url === "/delete_student/" + reqId && req.method === "DELETE") {
        const fileData = read_file("students.json")

        const foundedProduct = fileData.find((item) => item.id === reqId)

        if (!foundedProduct) {
            res.writeHead(404, options)
            return res.end(JSON.stringify({
                message: "Student not found"
            }))
        }

        fileData.forEach((item, idx) => {
                if (item.id === reqId) {
                    fileData.splice(idx, 1)
                }
            })

            res.writeHead(200, options);
            write_file("students.json", fileData)
            res.end(JSON.stringify({ message: "Deleted" }));
    }






});

app.listen(3000, () => {
    console.log("Server is running");

});