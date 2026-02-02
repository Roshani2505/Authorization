import supabase from "../config/supabase.js";

export const createTodo = async (req, res) => {
  const { title } = req.body;
  const userId = req.user.userId;

  const { error } = await supabase.from("todos").insert([
    { title, userId }
  ]);

  if (error) return res.status(500).json({ message: error.message });

  res.status(201).json({ message: "Todo created" });
};

export const getTodos = async (req, res) => {
  const userId = req.user.userId;

  const { data } = await supabase
    .from("todos")
    .select("*")
    .eq("userId", userId);

  res.json(data);
};

export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;

  const { data } = await supabase
    .from("todos")
    .select("*")
    .eq("id", id)
    .eq("userId", userId)
    .single();

  if (!data)
    return res.status(403).json({ message: "Not allowed" });

  await supabase
    .from("todos")
    .update(req.body)
    .eq("id", id);

  res.json({ message: "Todo updated" });
};

export const deleteTodo = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;

  const { data } = await supabase
    .from("todos")
    .select("*")
    .eq("id", id)
    .eq("userId", userId)
    .single();

  if (!data)
    return res.status(403).json({ message: "Not allowed" });

  await supabase.from("todos").delete().eq("id", id);

  res.json({ message: "Todo deleted" });
};
