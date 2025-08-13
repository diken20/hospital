const router = require('express').Router();
const auth = require('../middleware/authUser');
const orderTableControllers = require('../controllers/orderTable');

router.post("/addOrder", orderTableControllers.insert)
router.get("/getAllOrder", orderTableControllers.getAll)
router.get("/getAllOrderOfUser", orderTableControllers.getAllOfOneUser)
router.get("/getOneOrder/:id", orderTableControllers.getOne)
router.delete("/deleteOneOrder/:id", orderTableControllers.deleteOne)
router.patch("/updateOrder/:id", orderTableControllers.updateOne)

module.exports = router;