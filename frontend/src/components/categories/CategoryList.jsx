import Badge from '../ui/Badge';
import Loading from '../common/Loading';
import { getCategoryStyles, formatDate } from '../../utils/formatters';

const CategoryList = ({ categories = [], loading, onEdit, onDelete }) => {
  if (loading && (!categories || categories.length === 0)) return <Loading />;

  if (!Array.isArray(categories) || categories.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-lg">
        <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">
          {Array.isArray(categories) ? 'No se encontraron categorías en el sector' : 'Error al cargar el listado de categorías'}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-800">
            <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-widest text-cyber-cyan">Categoría</th>
            <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-widest text-cyber-cyan">Descripción</th>
            <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-widest text-cyber-cyan">Creada</th>
            <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-widest text-cyber-cyan text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/50">
          {categories.map((category) => (
            <tr key={category.id} className="hover:bg-cyber-cyan/5 transition-colors group">
              <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                  <Badge className={getCategoryStyles(category.color)}>
                    {category.name}
                  </Badge>
                  <span className="text-[9px] font-mono text-[var(--text-muted)]">ID: #{category.id}</span>
                </div>
              </td>
              <td className="py-4 px-4 text-sm text-[var(--text-secondary)]">
                {category.description || 'Sin descripción'}
              </td>
              <td className="py-4 px-4 text-[10px] font-mono text-[var(--text-muted)]">
                {formatDate(category.created_at)}
              </td>
              <td className="py-4 px-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(category)}
                    className="text-[10px] font-bold text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] transition-colors uppercase tracking-widest px-2 py-1"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onDelete(category.id)}
                    className="text-[10px] font-bold text-[var(--accent-secondary)] hover:opacity-80 transition-colors uppercase tracking-widest px-2 py-1"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CategoryList;
