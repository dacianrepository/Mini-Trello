package com.minitrello.board;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/boards")
public class BoardController {

    private  final BoardService service;

    @GetMapping
    public  List<BoardResponse> getAll( ) {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<BoardResponse> getById(@PathVariable Long id){
        return ResponseEntity.ok(service.findById( id ));
    }

    @PostMapping
    public ResponseEntity<BoardResponse> create(@Valid @RequestBody BoardRequest request){
       BoardResponse board = service.create( request);
       return ResponseEntity.created( URI.create("/api/boards/" + board.id())).body(board);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BoardResponse> update(@PathVariable Long id, @Valid @RequestBody BoardRequest request){
      return ResponseEntity.ok( service.update( id, request));

    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id){
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
