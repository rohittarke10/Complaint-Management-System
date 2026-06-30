function StatCard({ title, value, color }) {
    return (
        <div className="bg-white rounded-2xl shadow-lg p-6">

            <h3 className="text-gray-500">
                {title}
            </h3>

            <p
                className={`text-5xl font-bold mt-3 ${color}`}
            >
                {value}
            </p>

        </div>
    );
}

export default StatCard;