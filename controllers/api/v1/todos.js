const getAll = (req, res) => {
    res.json("get todos");
};

const create = (req, res) => {
    res.json("post todos");
}

const remove = (req, res) => {
    res.json("delete todos");
}

const update = (req, res) => {
    res.send("put todos");
}   

module.exports.getAll = getAll;
module.exports.create = create;
module.exports.remove = remove;
module.exports.update = update;