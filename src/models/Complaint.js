class Complaint {
    constructor(name, category, description) {
        this.name = name;
        this.category = category;
        this.description = description;
        this.priority = this.setPriority();
        this.status = "Pending";
        this.createdAt = new Date();
    }

    setPriority() {
        if (this.description.toLowerCase().includes("no network")) return "High";
        if (this.description.toLowerCase().includes("slow")) return "Medium";
        return "Low";
    }
}

module.exports = Complaint;
