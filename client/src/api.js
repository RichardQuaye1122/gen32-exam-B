export function createApi(baseUrl) {
    async function request(url, options = {}) {
        const response = await fetch(baseUrl + url, options);

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || "Something went wrong");
        }

        if (response.status === 204) {
            return null;
        }

        return response.json();
    }

    return {
        getFabric() {
            return request("/api/fabrics");
        },

        addFabric(fabric) {
            return request("/api/fabrics", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(fabric)
            });
        },

        removeFabric(id) {
            return request(`/api/fabrics/${id}`, {
                method: "DELETE"
            });
        }
    };
}