import { useState } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

const colorOptions = [
  { value: 'cyan', label: 'Cian' },
  { value: 'fuchsia', label: 'Fucsia' },
  { value: 'emerald', label: 'Verde' },
  { value: 'yellow', label: 'Amarillo' },
  { value: 'blue', label: 'Azul' },
  { value: 'slate', label: 'Gris' },
];

const CategoryForm = ({ onSubmit, loading }) => {
  const initialState = {
    name: '',
    description: '',
    color: 'cyan'
  };

  const [formData, setFormData] = useState(initialState);
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.name.trim()) {
      setFormError('El nombre es obligatorio.');
      return;
    }

    const success = await onSubmit(formData);

    if (success) {
      setFormData(initialState);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nombre"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Nombre de la categoría"
        required
      />
      <Input
        label="Descripción"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Detalles adicionales..."
      />
      <Select
        label="Color"
        name="color"
        value={formData.color}
        onChange={handleChange}
        options={colorOptions}
      />

      {formError && (
        <p className="text-xs text-[var(--accent-secondary)] font-bold uppercase">{formError}</p>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={loading}
        className="w-full mt-4"
      >
        {loading ? 'Procesando...' : 'Crear Categoría'}
      </Button>
    </form>
  );
};

export default CategoryForm;
