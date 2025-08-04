const express = require('express');
const router = express.Router();
const {
  getAllRecipes,
  createRecipe,
  getRecipeById,
  updateRecipe,
  deleteRecipe
} = require('../controllers/recipeController');

router.get('/recipe', getAllRecipes);
router.post('/recipe', createRecipe);
router.get('/recipe/:id', getRecipeById);
router.put('/recipe/:id', updateRecipe);
router.delete('/recipe/:id', deleteRecipe);

module.exports = router; 