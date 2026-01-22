//creating a modal for ajax calls

$(document).on('click', 'button[data-bs-toggle="ajax-modal"]', function (event) {
    event.preventDefault();

    var url = $(this).data('url');

    $.get(url).done(function (data) {
        $('#placeHolderHere').html(data);

        var modalEl = document.querySelector('#placeHolderHere .modal');
        var modal = new bootstrap.Modal(modalEl);
        modal.show();
    });

    var placeHolderElement = document.getElementById('placeHolderHere');
    placeHolderElement.on('click', '[data-bs-save="modal"]', function (event) {
        var form = $(this).parents('.modal').find('form');
        var actionUrl = form.attr('action');
        var sendData = form.serialize();
        $.post(actionUrl, sendData).done(function (data) {
            placeHolderElement.find('.modal').modal('hide');
        });
    });
});
