import { METRICS } from "../config/metrics";

export async function getTopServices(limit = 5) {
    const response = await fetch(
        `http://localhost:8080/api/services/top?limit=${limit}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch top services");
    }

    return response.json();
}

const BASE_URL = "http://localhost:8080";
export async function loginUser(credentials) {
    const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
    });

    if (!response.ok) {
        throw new Error("Login failed");
    }

    return response.json();
}
function authHeaders() {
    const token = sessionStorage.getItem("token");

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    };
}

export async function getCurrentUser() {
    const response = await fetch(`${BASE_URL}/users/me`, {
        method: "GET",
        headers: authHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to fetch current user");
    }

    return response.json();
}

export async function verifyUser(payload) {
    const response = await fetch(`${BASE_URL}/auth/verify`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Verification failed");
    }

    return response.text();
}

export async function resendVerificationCode(email) {
    const response = await fetch(`${BASE_URL}/auth/resend?email=${encodeURIComponent(email)}`, {
        method: "POST",
    });

    if (!response.ok) {
        throw new Error("Failed to resend code");
    }

    return response.text();
}

export async function registerUser(payload) {
    const response = await fetch(`${BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error("Registration failed");
    }

    return response.json();
}

export async function getQoSRanges() {
    const response = await fetch("http://localhost:8080/api/selection/ranges");

    if (!response.ok) {
        throw new Error("Failed to fetch QoS ranges");
    }

    return response.json();
}

export async function rankServices(filters) {
    const response = await fetch("http://localhost:8080/api/selection/rank", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(
            Object.fromEntries(METRICS.map((m) => [`${m.key}Weight`, filters[m.key]]))
        ),
    });

    if (!response.ok) {
        throw new Error("Failed to rank services");
    }

    return response.json();
}

export async function getSortedServices(metric, order = "asc", limit = 5) {
    const response = await fetch(
        `http://localhost:8080/api/services/sorted?metric=${metric}&order=${order}&limit=${limit}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch sorted services");
    }

    return response.json();
}

export async function searchClosestServices(filters) {
    const response = await fetch("http://localhost:8080/api/selection/search", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(
            Object.fromEntries(METRICS.map((m) => [m.key, filters[m.key]]))
        ),
    });

    if (!response.ok) {
        throw new Error("Failed to search closest services");
    }

    return response.json();
}