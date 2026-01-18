using LegoCollectorApi.Models;

namespace LegoCollectorApi.Repositories;

public class MockLegoRepository : ILegoRepository
{
    private readonly List<LegoSet> _sets = new()
    {
        new LegoSet { Id = 1, Name = "Millennium Falcon", Price = 159.99m },
        new LegoSet { Id = 2, Name = "Hogwarts Castle", Price = 399.99m },
        new LegoSet { Id = 3, Name = "City Fire Station", Price = 89.50m }
    };

    private int _nextId = 4;

    public IEnumerable<LegoSet> GetAll()
    {
        return _sets;
    }

    public LegoSet Add(LegoSet set)
    {
        var newSet = new LegoSet
        {
            Id = _nextId++,
            Name = set.Name,
            Price = set.Price
        };

        _sets.Add(newSet);
        return newSet;
    }

    public bool Delete(int id)
    {
        var existing = _sets.FirstOrDefault(s => s.Id == id);
        if (existing == null)
        {
            return false;
        }

        _sets.Remove(existing);
        return true;
    }
}
