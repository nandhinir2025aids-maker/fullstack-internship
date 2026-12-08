import { test, expect } from "@jest/globals";
import request from "supertest";
import app from "../server.js";

test("Get all students", async () => {
    const response = await request(app)
        .get("/api/students");

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveLength(2);
});

// Test 2: Add a new student
test("Add a new student", async () => {
    const response = await request(app)
        .post("/api/students")
        .set("Content-Type", "application/json")
        .send({
            id: 1,
            name: "Nandhini"
        });

    expect(response.statusCode).toBe(201);
    expect(response.body.name).toBe("Nandhini");
});
