const router = require("express").Router();
const Vehicle = require("../models/Vehicle");
const auth = require("../middleware/auth");
router.use(auth);
router.get("/", async (req, res, next) => { try { res.json(await Vehicle.find({ user: req.user._id }).sort({ createdAt: -1 })); } catch(e){next(e);} });
router.post("/", async (req, res, next) => {
  try { const vehicle = await Vehicle.create({ ...req.body, user: req.user._id }); res.status(201).json(vehicle); } catch(e){next(e);}
});
router.get("/:id", async (req, res, next) => { try { const v = await Vehicle.findOne({ _id: req.params.id, user: req.user._id }); if(!v) return res.status(404).json({message:"Vehicle not found"}); res.json(v); } catch(e){next(e);} });
router.put("/:id", async (req, res, next) => { try { const v = await Vehicle.findOneAndUpdate({ _id:req.params.id, user:req.user._id }, req.body, {new:true, runValidators:true}); if(!v) return res.status(404).json({message:"Vehicle not found"}); res.json(v); } catch(e){next(e);} });
router.delete("/:id", async (req, res, next) => { try { const v = await Vehicle.findOneAndDelete({ _id:req.params.id, user:req.user._id }); if(!v) return res.status(404).json({message:"Vehicle not found"}); res.json({message:"Vehicle deleted"}); } catch(e){next(e);} });
module.exports = router;
