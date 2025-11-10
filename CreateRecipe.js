import React, { useState } from 'react';
import { Box, Typography, Grid, Button, Paper } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import OpenAI from "openai";

const ingredientsData = [
  { id: 1, name: 'Apple', category: 'Fruits' },
  { id: 2, name: 'Banana', category: 'Fruits' },
  { id: 3, name: 'Orange', category: 'Fruits' },
  { id: 4, name: 'Strawberries', category: 'Fruits' },
  { id: 5, name: 'Grapes', category: 'Fruits' },
  { id: 6, name: 'Broccoli', category: 'Vegetables' },
  { id: 7, name: 'Carrots', category: 'Vegetables' },
  { id: 8, name: 'Spinach', category: 'Vegetables' },
  { id: 9, name: 'Bell Peppers', category: 'Vegetables' },
  { id: 10, name: 'Onions', category: 'Vegetables' },
  { id: 11, name: 'Chicken', category: 'Protein' },
  { id: 12, name: 'Beef', category: 'Protein' },
  { id: 13, name: 'Tofu', category: 'Protein' },
  { id: 14, name: 'Eggs', category: 'Protein' },
  { id: 15, name: 'Salmon', category: 'Protein' },
  { id: 16, name: 'Rice', category: 'Carbs' },
  { id: 17, name: 'Pasta', category: 'Carbs' },
  { id: 18, name: 'Bread', category: 'Carbs' },
  { id: 19, name: 'Quinoa', category: 'Carbs' },
  { id: 20, name: 'Potatoes', category: 'Carbs' },
  { id: 21, name: 'Basil', category: 'Herbs & Spices' },
  { id: 22, name: 'Oregano', category: 'Herbs & Spices' },
  { id: 23, name: 'Garlic', category: 'Herbs & Spices' },
  { id: 24, name: 'Ginger', category: 'Herbs & Spices' },
  { id: 25, name: 'Chili Powder', category: 'Herbs & Spices' },
  { id: 26, name: 'Milk', category: 'Dairy' },
  { id: 27, name: 'Cheese', category: 'Dairy' },
  { id: 28, name: 'Yogurt', category: 'Dairy' },
  { id: 29, name: 'Butter', category: 'Dairy' },
  { id: 30, name: 'Cream', category: 'Dairy' },
  { id: 31, name: 'Avocado Oil', category: 'Oils' },
  { id: 32, name: 'Vegetable Oil', category: 'Oils' },
  { id: 33, name: 'Olive Oil', category: 'Oils' },
  { id: 34, name: 'Mustard Oil', category: 'Oils' },
  { id: 35, name: 'Salt', category: 'Seasoning' },
  { id: 36, name: 'Black Pepper', category: 'Seasoning' },
  { id: 37, name: 'Garlic Powder', category: 'Seasoning' },
  { id: 38, name: 'Onion Powder', category: 'Seasoning' },
  { id: 39, name: 'Paprika', category: 'Seasoning' },
  { id: 40, name: 'Cumin', category: 'Seasoning' },
  { id: 41, name: 'Turmeric', category: 'Seasoning' },
];

const categories = ['All', 'Fruits', 'Vegetables', 'Protein', 'Carbs', 'Oils', 'Dairy', 'Seasoning'];

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

const CreateRecipe = () => {
  const theme = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [ingredientsToShow, setIngredientsToShow] = useState([]);
  const [recipes, setRecipes] = useState([]);

  const handleCategoryChange = (category) => setSelectedCategory(category);

  const handleIngredientToggle = (ingredient) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((item) => item !== ingredient)
        : [...prev, ingredient]
    );
  };

  const filteredIngredients =
    selectedCategory === 'All'
      ? ingredientsData
      : ingredientsData.filter((i) => i.category === selectedCategory);

  const handleShowIngredients = () => setIngredientsToShow([...selectedIngredients]);

  const handleGenerateRecipe = async () => {
    try {
      const prompt = `Create a recipe using the following ingredients: ${selectedIngredients.join(', ')}. Include a title, ingredients list, and instructions.`;

      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 400,
        temperature: 0.7,
      });

      const recipeText = response.choices[0].message.content;
      setRecipes([recipeText]);
    } catch (error) {
      console.error("Error fetching recipe:", error);
      alert("Failed to generate recipe. Please try again.");
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Select Ingredients
      </Typography>

      {/* Category Buttons */}
      <Box sx={{ mb: 2 }}>
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <Button
              key={category}
              variant={isSelected ? 'contained' : 'outlined'}
              onClick={() => handleCategoryChange(category)}
              sx={{
                mr: 1,
                mb: 1,
                color: isSelected
                  ? theme.palette.getContrastText(theme.palette.primary.main)
                  : theme.palette.text.primary,
                backgroundColor: isSelected
                  ? theme.palette.primary.main
                  : theme.palette.mode === 'dark'
                    ? theme.palette.background.paper
                    : '#f0f0f0',
                borderColor: theme.palette.divider,
                '&:hover': {
                  backgroundColor: isSelected
                    ? theme.palette.primary.dark
                    : theme.palette.action.hover,
                },
              }}
            >
              {category}
            </Button>
          );
        })}
      </Box>

      {/* Ingredients Grid */}
      <Grid container spacing={3}>
        {filteredIngredients.map((ingredient) => {
          const isSelected = selectedIngredients.includes(ingredient.name);
          return (
            <Grid item xs={6} sm={4} md={3} key={ingredient.id}>
              <Paper
                sx={{
                  textAlign: 'center',
                  p: 2,
                  cursor: 'pointer',
                  border: `2px solid ${
                    isSelected
                      ? theme.palette.success.main
                      : theme.palette.divider
                  }`,
                  backgroundColor: isSelected
                    ? theme.palette.mode === 'dark'
                      ? theme.palette.success.dark
                      : theme.palette.success.light
                    : theme.palette.mode === 'dark'
                      ? theme.palette.grey[900]
                      : theme.palette.grey[100],
                  color: theme.palette.text.primary,
                  boxShadow: isSelected
                    ? `0px 0px 10px ${theme.palette.success.main}`
                    : 'none',
                  '&:hover': {
                    backgroundColor: isSelected
                      ? theme.palette.success.main
                      : theme.palette.action.hover,
                  },
                }}
                onClick={() => handleIngredientToggle(ingredient.name)}
              >
                <Typography variant="h6">{ingredient.name}</Typography>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      {/* Show Selected Ingredients */}
      <Button
        variant="contained"
        sx={{ mt: 3 }}
        onClick={handleShowIngredients}
      >
        Show Selected Ingredients
      </Button>

      {/* Selected Ingredients */}
      {ingredientsToShow.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" gutterBottom>
            Selected Ingredients:
          </Typography>
          <Typography sx={{ mb: 2 }}>{ingredientsToShow.join(', ')}</Typography>

          <Button
            variant="contained"
            onClick={handleGenerateRecipe}
          >
            Generate Recipe
          </Button>
        </Box>
      )}

      {/* Generated Recipe */}
      {recipes.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" gutterBottom>
            Generated Recipe:
          </Typography>
          <Paper
            sx={{
              p: 2,
              mt: 2,
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.primary,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Typography whiteSpace="pre-line">{recipes[0]}</Typography>
          </Paper>
        </Box>
      )}
    </Box>
  );
};

export default CreateRecipe;
