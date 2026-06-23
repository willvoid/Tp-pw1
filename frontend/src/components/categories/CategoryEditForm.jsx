import { useState, useEffect } from 'react';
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

const CategoryEditForm = ({ category, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: 'cyan'
  });

  useEffect(() => {
    if (category) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        name: category.name || '',
        description: category.description || '',
        color: category.color || 'cyan'
      });
    }
  }, [category]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(category.id, formData);
  };

  return (
    <div className="fixed inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="cyber-card w-full max-w-lg border-[var(--accent-secondary)]/50 shadow-cyber-fuchsia">
        <h2 className="text-xl font-black text-[var(--accent-secondary)] uppercase tracking-widest mb-6 italic">
          Modificar Categoría_ID #{category.id}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nombre"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input
            label="Descripción"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
          <Select
            label="Color"
            name="color"
            value={formData.color}
            onChange={handleChange}
            options={colorOptions}
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onCancel}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="fuchsia"
              disabled={loading}
              className="flex-1"
            >
              {loading ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryEditForm;
