exports.getUsers = (req, res) => {
    const dummyUseers = [
        {
            id: 1, name:"harsh"
        },
        {
            id: 2, name: "Shivani"
        }
    ];

    res.json(dummyUseers);
}

exports.getSingleUsers = (req, res) => {
    const dunmmyUsers = [
        {
            id: 1, name: "Harsh Sanjay Yadav"
        }
    ];
    res.json(dunmmyUsers);
}