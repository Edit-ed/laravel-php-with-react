<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // retrieve all notes
        $notes= Note::latest()->get();

        return response()->json($notes);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // store a note
        $validated=$request->validate([ 'title'=>'required|string|max:255', 'content'=>'nullable|string',]);
        $note = Note::create($validated);

        return response()->json($note, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Note $note)
    {
        // retrieve one note
        // NOTE: The id is already store in Note $note throught route model binding,similar to get_object_or_404 in Django. 
        // GET /api/notes/{id} <- the id is in $note
        return response()->json($note);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Note $note)
    {
        // update a note
        $validated = $request->validate([
            'title'=>'sometimes|nullable|string|max:255',
            'content'=>'nullable|string',
        ]);
        $note->update($validated);
        return response()->json($note);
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
