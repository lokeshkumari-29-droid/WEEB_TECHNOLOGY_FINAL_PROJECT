const router = require("express").Router();
const Maintenance = require("../models/Maintenance");
const Vehicle = require("../models/Vehicle");
const auth = require("../middleware/auth");
router.use(auth);
router.get("/", async (req, res, next) => {
  try { res.json(await Maintenance.find({ user:req.user._id }).populate("vehicle", "nickname make model").sort({ date:-1, serviceDate:-1, createdAt:-1 })); } catch(e){next(e);}
});
router.post("/", async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findOne({ _id:req.body.vehicle, user:req.user._id });
    if (!vehicle) return res.status(404).json({message:"Vehicle not found"});
    const item = await Maintenance.create({...req.body, user:req.user._id});
    res.status(201).json(await item.populate("vehicle", "nickname make model"));
  } catch(e){next(e);}
});
router.put("/:id", async (req, res, next) => {
  try {
    const update = {...req.body};
    if (update.vehicle) {
      const vehicle = await Vehicle.findOne({_id:update.vehicle, user:req.user._id});
      if (!vehicle) return res.status(404).json({message:"Vehicle not found"});
    }
    const item = await Maintenance.findOneAndUpdate({_id:req.params.id,user:req.user._id}, update, {new:true,runValidators:true}).populate("vehicle","nickname make model");
    if (!item) return res.status(404).json({message:"Record not found"});
    res.json(item);
  } catch(e){next(e);}
});
router.delete("/:id", async (req, res, next) => {
  try { const item = await Maintenance.findOneAndDelete({_id:req.params.id,user:req.user._id}); if(!item) return res.status(404).json({message:"Record not found"}); res.json({message:"Record deleted"}); } catch(e){next(e);}
});
module.exports = router;
