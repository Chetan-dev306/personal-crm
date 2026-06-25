const db = require("../db");

const addContact = (req, res) => {
    const {
        name,
        email,
        phone,
        company,
        notes
    } = req.body;

    const sql = `
        INSERT INTO contacts
        (user_id,name,email,phone,company,notes)
        VALUES (?,?,?,?,?,?)
    `;

    db.query(
        sql,
        [
            req.user.id,
            name,
            email,
            phone,
            company,
            notes
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.status(201).json({
                message: "Contact added successfully"
            });
        }
    );
};

const getContacts = (req, res) => {
    const sql =
        "SELECT * FROM contacts WHERE user_id = ? ORDER BY created_at DESC";

    db.query(
        sql,
        [req.user.id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
};

const updateContact = (req, res) => {
    const { id } = req.params;

    const {
        name,
        email,
        phone,
        company,
        notes
    } = req.body;

    const sql = `
        UPDATE contacts
        SET name=?,
            email=?,
            phone=?,
            company=?,
            notes=?
        WHERE id=? AND user_id=?
    `;

    db.query(
        sql,
        [
            name,
            email,
            phone,
            company,
            notes,
            id,
            req.user.id
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Contact updated successfully"
            });
        }
    );
};

const deleteContact = (req, res) => {
    const { id } = req.params;

    const sql =
        "DELETE FROM contacts WHERE id=? AND user_id=?";

    db.query(
        sql,
        [id, req.user.id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Contact deleted successfully"
            });
        }
    );
};




module.exports = {
    addContact, getContacts,updateContact,deleteContact
};