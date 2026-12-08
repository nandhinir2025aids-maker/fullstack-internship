import { expect, test } from "@jest/globals";
import request from "supertest";
import app from "./server.js";

test("supports the college CRUD lifecycle", async () => {
    const createResponse = await request(app)
        .post("/api/colleges")
        .send({ name: "North College", location: "Springfield" });

    expect(createResponse.statusCode).toBe(201);
    expect(createResponse.body).toMatchObject({
        name: "North College",
        location: "Springfield",
    });
    expect(createResponse.body.id).toBeDefined();

    const collegeId = createResponse.body.id;
    const listResponse = await request(app).get("/api/colleges");

    expect(listResponse.statusCode).toBe(200);
    expect(listResponse.body).toContainEqual(createResponse.body);

    const updateResponse = await request(app)
        .put(`/api/colleges/${collegeId}`)
        .send({ name: "Updated College", location: "Shelbyville" });

    expect(updateResponse.statusCode).toBe(200);
    expect(updateResponse.body).toEqual({
        id: collegeId,
        name: "Updated College",
        location: "Shelbyville",
    });

    const deleteResponse = await request(app).delete(
        `/api/colleges/${collegeId}`
    );

    expect(deleteResponse.statusCode).toBe(204);
    expect(deleteResponse.text).toBe("");
    expect((await request(app).get("/api/colleges")).body).not.toContainEqual(
        updateResponse.body
    );
});

test("returns 404 when updating or deleting a missing college", async () => {
    const updateResponse = await request(app)
        .put("/api/colleges/missing")
        .send({ name: "Unknown College" });
    const deleteResponse = await request(app).delete(
        "/api/colleges/missing"
    );

    expect(updateResponse.statusCode).toBe(404);
    expect(deleteResponse.statusCode).toBe(404);
});
