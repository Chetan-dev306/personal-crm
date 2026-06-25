import { useEffect, useState } from "react";
import API from "../services/api";

function Contacts() {
    const [contacts, setContacts] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        notes: ""
    });

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.get("/contacts", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setContacts(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const addContact = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            await API.post("/contacts", form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Contact Added");

            setForm({
                name: "",
                email: "",
                phone: "",
                company: "",
                notes: ""
            });

            fetchContacts();
        } catch (error) {
            console.log(error);
        }
    };

    const updateContact = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            await API.put(
                `/contacts/${editingId}`,
                form,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Contact Updated");

            setEditingId(null);

            setForm({
                name: "",
                email: "",
                phone: "",
                company: "",
                notes: ""
            });

            fetchContacts();
        } catch (error) {
            console.log(error);
        }
    };

    const deleteContact = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await API.delete(`/contacts/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Contact Deleted");

            fetchContacts();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container mt-5">

            <h1 className="page-title">
                Personal CRM
            </h1>

            <div className="form-container mb-4">

                <h3 className="mb-4">
                    {editingId
                        ? "Edit Contact"
                        : "Add New Contact"}
                </h3>

                <form
                    onSubmit={
                        editingId
                            ? updateContact
                            : addContact
                    }
                >
                    <input
                        className="form-control mb-3"
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-3"
                        type="text"
                        name="phone"
                        placeholder="Phone"
                        value={form.phone}
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-3"
                        type="text"
                        name="company"
                        placeholder="Company"
                        value={form.company}
                        onChange={handleChange}
                    />

                    <textarea
                        className="form-control mb-3"
                        name="notes"
                        placeholder="Notes"
                        value={form.notes}
                        onChange={handleChange}
                    />

                    <button
                        type="submit"
                        className={
                            editingId
                                ? "btn btn-success"
                                : "btn btn-primary"
                        }
                    >
                        {
                            editingId
                                ? "Update Contact"
                                : "Add Contact"
                        }
                    </button>
                </form>
            </div>

            <div className="row mb-4">
                <div className="col-md-4">

                    <div className="card bg-primary text-white">

                        <div className="card-body text-center">

                            <h2>
                                {contacts.length}
                            </h2>

                            <h5>
                                Total Contacts
                            </h5>

                        </div>

                    </div>

                </div>
            </div>

            <div className="table-container">

                <table className="table table-hover table-striped">

                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Company</th>
                            <th>Notes</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {contacts.map((contact) => (
                            <tr key={contact.id}>

                                <td>{contact.name}</td>
                                <td>{contact.email}</td>
                                <td>{contact.phone}</td>
                                <td>{contact.company}</td>
                                <td>{contact.notes}</td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => {

                                            setEditingId(contact.id);

                                            setForm({
                                                name: contact.name || "",
                                                email: contact.email || "",
                                                phone: contact.phone || "",
                                                company: contact.company || "",
                                                notes: contact.notes || ""
                                            });

                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => {

                                            if (
                                                window.confirm(
                                                    "Are you sure you want to delete this contact?"
                                                )
                                            ) {
                                                deleteContact(contact.id);
                                            }

                                        }}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Contacts;