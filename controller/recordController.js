const db = require("../models/queries");

// controlador encargado de recibir datos y enviarlos a renderizar
exports.showData = async (req,res)=>{
    const data = await db.display_data();
    res.render("index",{records:data});
};

// controlador encargado de recibir datos y agregar un tema a la db
exports.addRecord = async (req,res)=>{
    const {tema,link} = req.body;

    const ok = await db.add_subject(tema,link);

    res.json({success: ok});
};
// controlador encargado de actualizar un tema
exports.updateRecord = async (req,res) => {
    const {record_id,tema,link} =req.body

    const ok = await db.update_subject(record_id,tema,link)
    res.json({succes:ok})

}


// controlador encargado de add un voto
exports.addVote = async (req,res) => {
    const {record_id} = req.body
    const ok = await db.add_vote(record_id);

    res.json({success: ok});

}
// controlador encargado de remover un voto
exports.removeVote = async (req,res) => {
    const {record_id} = req.body
    const ok = await db.remove_vote(record_id);

    res.json({succes:ok})
}
