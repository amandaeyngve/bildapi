var express = require('express');
var router = express.Router();

var BilModel = require('../models/BilModel.js');

router.get('/', function(req, res, next) {
  BilModel.find()
    .then(function(bilarna) {
      res.json(bilarna);
    })
    .catch(function(err) {
      next(err);
    });
});

//Post-routen
router.post('/', function(req, res, next) {
 
  BilModel.create(req.body)
    .then(function(post) {
      res.json(post); 
    })
    .catch(function(err) {
      next(err);
    });
});

//Delete delen
router.delete('/:id', function(req, res, next) {
  BilModel.findByIdAndDelete(req.params.id)
    .then(function(post) {
      res.json(post);
    })
    .catch(function(err) {
      next(err);
    });
});



module.exports = router;

