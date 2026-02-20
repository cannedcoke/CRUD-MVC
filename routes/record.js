const express = require("express");
const router = express.Router();
const controller = require("../controller/recordController");


// defino api endpoints y le indico que funcion del controlador usar

router.get("/", controller.showData);
router.post("/add", controller.addRecord);
router.post("/vote",controller.addVote)
router.delete("/unVote",controller.removeVote)
router.put("/update",controller.updateRecord)
// exporto para poder acceder externamente
module.exports = router;
