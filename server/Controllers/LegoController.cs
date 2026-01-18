using LegoCollectorApi.Models;
using LegoCollectorApi.Repositories;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LegoCollectorApi.Controllers;

[ApiController]
[Route("api/lego")]
[Authorize]
public class LegoController : ControllerBase
{
    private readonly ILegoRepository _repository;

    public LegoController(ILegoRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public ActionResult<IEnumerable<LegoSet>> GetAll()
    {
        return Ok(_repository.GetAll());
    }

    [HttpPost]
    public ActionResult<LegoSet> Add([FromBody] LegoSet set)
    {
        var added = _repository.Add(set);
        return Ok(added);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var removed = _repository.Delete(id);
        if (!removed)
        {
            return NotFound();
        }

        return NoContent();
    }
}
