
import { useForm } from "react-hook-form";

interface AddPostProps {
  onAdd: (title: string, content: string) => void;
}

type FormData = {
  title: string;
  content: string;
};

function AddPost({ onAdd }: AddPostProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    onAdd(data.title, data.content);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ marginBottom: "20px" }}>
      <h2>Add New Post</h2>
      <input
        type="text"
        placeholder="Post title"
        {...register("title", { required: "Title is required" })}
      />
      {errors.title && (
        <span style={{ color: "red" }}>{errors.title.message}</span>
      )}
      <textarea
        placeholder="Post content"
        {...register("content", { required: "Content is required" })}
      />
      {errors.content && (
        <span style={{ color: "red" }}>{errors.content.message}</span>
      )}
      <button type="submit">Add Post</button>
    </form>
  );
}

export default AddPost;
