<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // retrieve all notes
        $query = Note::with('categories')->latest();

        if ($request->category) {
            $query->whereHas('categories', fn($q) => $q->where('categories.id', $request->category));
        }

        return $query->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // store a note
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'category_ids' => 'array',
            'category_ids.*' => 'exists:categories,id',
        ]);
        $note = Note::create($validated);
        $note->categories()->sync($request->category_ids ?? []);

        return response()->json($note->load('categories'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Note $note)
    {
        // retrieve one note
        // NOTE: The id is already store in Note $note throught route model binding,similar to get_object_or_404 in Django. 
        // GET /api/notes/{id} <- the id is in $note
        return $note->load('categories');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Note $note)
    {
        // update a note
        $validated = $request->validate([
            'title' => 'sometimes|nullable|string|max:255',
            'content' => 'nullable|string',
            'category_ids' => 'array',
            'category_ids.*' => 'exists:categories,id',
        ]);
        $note->update($validated);
        if ($request->has('category_ids')) {
            $note->categories()->sync($request->category_ids ?? []);
        }
        return response()->json($note->load('categories'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Note $note)
    {
        // delete a note
        $note->delete();
        return response()->noContent();
    }
}
