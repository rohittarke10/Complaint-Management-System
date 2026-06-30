import ComplaintRow from "./ComplaintRow";

function ComplaintTable({ complaints, onAssign, onDelete }) {

    return (

        <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">

            <table className="min-w-[900px] w-full">

                <thead className="bg-slate-900 text-white">

                    <tr>

                        <th className="p-4 text-left">Title</th>
                        <th>Category</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Worker</th>
                        <th>Remarks</th>
                        <th>Action</th>
                        

                    </tr>

                </thead>

                <tbody>

                    {complaints.map((complaint) => (

                        <ComplaintRow
                            key={complaint.id}
                            complaint={complaint}
                            onAssign={onAssign}
                            onDelete={onDelete}
                        />

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default ComplaintTable;