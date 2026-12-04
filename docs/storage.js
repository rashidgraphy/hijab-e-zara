const DB_KEY = "hijab_e_zahra_database";

function getDatabase() {
    try {
        const data = localStorage.getItem(DB_KEY);
        if (data) return JSON.parse(data);
    } catch (error) {
        console.error("Database read error:", error);
    }

    return {
        products: [],
        otherStock: [],
        sales: [],
        customers: [],
        expenses: [],
        payments: []
    };
}

function saveDatabase(database) {
    try {
        localStorage.setItem(DB_KEY, JSON.stringify(database));
        return true;
    } catch (error) {
        alert("Storage full or save failed. Please check available phone storage.");
        return false;
    }
}

function getRecords(section) {
    const database = getDatabase();
    return Array.isArray(database[section]) ? database[section] : [];
}

function addRecord(section, record) {
    const database = getDatabase();

    if (!Array.isArray(database[section])) {
        database[section] = [];
    }

    database[section].push({
        ...record,
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        createdAt: new Date().toISOString()
    });

    return saveDatabase(database);
}

function updateRecord(section, id, updates) {
    const database = getDatabase();
    const records = database[section] || [];
    const index = records.findIndex(item => item.id === id);

    if (index === -1) return false;

    records[index] = { ...records[index], ...updates };
    return saveDatabase(database);
}

function deleteRecord(section, id) {
    const database = getDatabase();

    if (!Array.isArray(database[section])) return false;

    database[section] = database[section].filter(item => item.id !== id);
    return saveDatabase(database);
}
